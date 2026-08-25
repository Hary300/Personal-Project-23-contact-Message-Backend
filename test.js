class Test {}

Test.modelName = 'User';

console.log(Test);

function Data(name, age) {
  this.name = name;
  this.age = age;
}

Data.dataName = 'john';

const data1 = new Data('hary', 20);
console.log(data1);

console.log(Data);
