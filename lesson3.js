const users = [
    { id: 1, name: "Аня", age: 19, active: true },
    { id: 2, name: "Боря", age: 17, active: false },
    { id: 3, name: "Вика", age: 22, active: true },
    { id: 4, name: "Гоша", age: 16, active: true },
  ];
  
  const adults = users.filter((u) => u.age >= 18);
  console.log("Взрослые:", adults);
  
  const names = users.map((u) => u.name);
  console.log("Имена:", names);
  
  const firstActiveAdult = users.find((u) => u.active && u.age >= 18);
  console.log("Первый активный взрослый:", firstActiveAdult);

  const labels = users
  .filter((u) => u.active)
  .map((u) => `${u.name} (${u.age})`);
  console.log(labels);

  const user3 = users.find((u) => u.id === 3);
  console.log(user3);