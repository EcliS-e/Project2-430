const handleError = (message) => {
  document.getElementById('errorMessage').textContent = message;
  console.log(message);
  document.getElementById('memoMessage').classList.remove('hidden');
};

const sendPost = async (url, data, handler) => {
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();
    console.log("no error");

  if(result.redirect) {
    window.location = result.redirect;
  }

  if(result.error) {
    handleError(result.error);
  }
  if(handler) {
    handler(result);
  }
};

const hideError = () => {
    console.log("error");
};

module.exports = {
    handleError,
    sendPost,
    hideError,
};