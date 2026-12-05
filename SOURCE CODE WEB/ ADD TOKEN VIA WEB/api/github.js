const CONFIG = {
  owner:  '',                          // username GitHub (kosongkan = otomatis dari PAT)
  repo:   'NAMA_REPO',                 // repo tempat tokens.json disimpan
  branch: 'main',                      // branch
  path:   'tokens.json',               // file tujuan
  pat:    'ghp_ISI_TOKEN_KAMU'         // GitHub PAT (Contents: Read and write)
};
/* ======================================== */

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method tidak diizinkan.' });
  }

  const { repo, branch, path, pat } = CONFIG;
  let owner = CONFIG.owner.trim();

  if (repo === 'NAMA_REPO' || pat.includes('ISI_TOKEN')) {
    return res.status(500).json({ error: 'CONFIG di api/github.js belum diisi.' });
  }

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  const token = typeof body?.token === 'string' ? body.token.trim() : '';
  if (!token) return res.status(400).json({ error: 'Token wajib diisi.' });
  if (token.length > 2000) return res.status(400).json({ error: 'Token terlalu panjang.' });

  const authHeaders = {
    Authorization: `Bearer ${pat}`,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'add-token'
  };

  // Username kosong: ambil otomatis dari pemilik PAT
  if (!owner) {
    try {
      const me = await fetch('https://api.github.com/user', { headers: authHeaders });
      if (me.status === 401) return res.status(502).json({ error: 'GitHub token salah atau kedaluwarsa.' });
      if (!me.ok) return res.status(502).json({ error: 'Gagal mendeteksi username GitHub (' + me.status + ').' });
      owner = (await me.json()).login;
    } catch (e) {
      return res.status(500).json({ error: 'Server error: ' + e.message });
    }
  }

  const url = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${path.split('/').map(encodeURIComponent).join('/')}`;
  const headers = {
    Authorization: `Bearer ${pat}`,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'add-token'
  };

  const fail = (status) => {
    if (status === 401) return 'GitHub token di server salah atau kedaluwarsa.';
    if (status === 403) return 'GitHub token tidak punya izin Contents: Read and write.';
    if (status === 404) return 'Repo atau branch tidak ketemu.';
    return 'Gagal menyimpan ke GitHub (' + status + ').';
  };

  try {
    for (let attempt = 0; attempt < 2; attempt++) {
      // Baca file saat ini
      const get = await fetch(`${url}?ref=${encodeURIComponent(branch)}`, { headers });
      let sha, tokens = [];
      if (get.status === 200) {
        const f = await get.json();
        sha = f.sha;
        try {
          const d = JSON.parse(Buffer.from(f.content, 'base64').toString('utf8'));
          tokens = Array.isArray(d) ? d : (Array.isArray(d.tokens) ? d.tokens : []);
        } catch (e) {
          return res.status(500).json({ error: 'Isi file di repo bukan JSON yang valid.' });
        }
      } else if (get.status !== 404) {
        return res.status(502).json({ error: fail(get.status) });
      }

      tokens.push(token);

      // Tulis kembali
      const put = await fetch(url, {
        method: 'PUT',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: 'Tambah token',
          content: Buffer.from(JSON.stringify({ tokens }, null, 2) + '\n', 'utf8').toString('base64'),
          branch,
          ...(sha ? { sha } : {})
        })
      });

      if (put.ok) return res.status(200).json({ ok: true });
      if (put.status === 409 || put.status === 422) continue; 
      return res.status(502).json({ error: fail(put.status) });
    }
    return res.status(409).json({ error: 'Bentrok versi file. Coba lagi.' });
  } catch (e) {
    return res.status(500).json({ error: 'Server error: ' + e.message });
  }
};
