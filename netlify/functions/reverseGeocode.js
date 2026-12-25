const baseUrl = 'https://api.tomtom.com/search/2/reverseGeocode';
const apiKey = process.env.REV_GEO_API_KEY;

exports.handler = async (event) => {

  const lat = event.queryStringParameters?.lat;
  const lon = event.queryStringParameters?.lon;

  const response = await fetch(`${baseUrl}/${lat},${lon}.json?key=${apiKey}`);
  const data = await response.json();

  return {
    statusCode: 200,
    body: JSON.stringify(data)
  };

};
