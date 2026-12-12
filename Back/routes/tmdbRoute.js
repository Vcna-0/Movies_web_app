const express = require('express');

const router = express.Router();

async function sendTmdbResponse(res, path, params = {}) {
    const apiKey = process.env.TMDB_API_KEY?.trim();
    if (!apiKey) {
        return res.status(503).json({ message: 'Catalogue indisponible.' });
    }

    const url = new URL('https://api.themoviedb.org');
    url.pathname = '/3' + path;
    url.search = new URLSearchParams({ ...params, api_key: apiKey }).toString();

    try {
        const response = await fetch(url, {
            redirect: 'error',
            signal: AbortSignal.timeout(8000),
        });

        if (!response.ok) {
            const status = [404, 429].includes(response.status) ? response.status : 502;
            return res.status(status).json({ message: 'Impossible de récupérer les données du catalogue.' });
        }

        return res.json(await response.json());
    } catch {
        return res.status(502).json({ message: 'Impossible de récupérer les données du catalogue.' });
    }
}

router.get('/search/multi', (req, res) => {
    const query = typeof req.query.query === 'string' ? req.query.query.trim() : '';
    if (!query) {
        return res.status(400).json({ message: 'La recherche est vide.' });
    }

    return sendTmdbResponse(res, req.path, { query, include_adult: 'false' });
});

router.get(
    ['/trending/all/day', '/movie/popular', '/tv/popular', '/:type(movie|tv|person)/:id(\\d+)'],
    (req, res) => sendTmdbResponse(res, req.path, { language: 'fr-FR' })
);

router.get(
    ['/:type(movie|tv)/:id(\\d+)/credits', '/movie/:id(\\d+)/videos'],
    (req, res) => sendTmdbResponse(res, req.path)
);

module.exports = router;
