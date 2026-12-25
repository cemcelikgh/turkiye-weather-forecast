const baseUrl = 'https://api.tomorrow.io/v4/weather/forecast';
const apiKey = process.env.WEA_FOR_API_KEY;

exports.handler = async (event) => {

  const city = event.queryStringParameters?.city;

  const response = await fetch(
    `${baseUrl}?location=${city}&timesteps=1d&units=metric&apikey=${apiKey}`,
    {
      method: 'GET',
      headers: {
        accept: 'application/json',
        'accept-encoding': 'deflate, gzip, br'
      }
    }
  );
  const data = await response.json();

  return {
    statusCode: 200,
    body: JSON.stringify(data)
  };

};
