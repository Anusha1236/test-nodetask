// test-auth.js
import axios from 'axios';

try {
  const res = await axios.get(
    'https://be-recruitment-task.onrender.com/pollution',
    {
      auth: {
        username: 'testuser',
        password: 'testpass'
      }
    }
  );

  console.log(res.data);
} catch (err) {
  console.error(err.response?.status, err.response?.data);
}
