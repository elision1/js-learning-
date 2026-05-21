/*async function loadUser() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/1");

    if (!response.ok) {
      throw new Error(`Сервер ответил: ${response.status}`);
    }

    const user = await response.json();
    console.log(user.name, user.email);
  } catch (error) {
    console.error("Ошибка:", error.message);
  }
}

async function loadUser2() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/2");

    if (!response.ok) {
      throw new Error(`Сервер ответил: ${response.status}`);
    }

    const user = await response.json();
    console.log(user.phone);
  } catch (error) {
    console.error("Ошибка:", error.message);
  }
}*/

async function loadUser(id) {
  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/users/${id}`
    );

    if (!response.ok) {
      throw new Error(`Сервер ответил: ${response.status}`);
    }

    const user = await response.json();
    console.log(user.name, user.email);
  } catch (error) {
    console.error("Ошибка:", error.message);
  }
}

loadUser(1);
loadUser(2);
