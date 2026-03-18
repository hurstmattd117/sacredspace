exports.handler = async function(event) {
  const { bibleId, chapterId } = event.queryStringParameters || {};

  if (!bibleId || !chapterId) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: 'Missing bibleId or chapterId parameters' })
    };
  }

  const url = `https://rest.api.bible/v1/bibles/${bibleId}/chapters/${chapterId}?content-type=text&include-notes=false&include-titles=false&include-chapter-numbers=false&include-verse-numbers=true&include-verse-spans=false`;

  try {
    const resp = await fetch(url, {
      headers: { 'api-key': process.env.BIBLE_API_KEY }
    });

    const data = await resp.json();

    return {
      statusCode: resp.status,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message })
    };
  }
};
