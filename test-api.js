// Test API connection from frontend
const testApi = async () => {
  try {
    const response = await fetch('http://localhost:5000/api/courses');
    console.log('Response status:', response.status);
    const data = await response.json();
    console.log('Data received:', data.slice(0, 2)); // Show first 2 courses
  } catch (error) {
    console.error('API Error:', error);
  }
};

testApi();
