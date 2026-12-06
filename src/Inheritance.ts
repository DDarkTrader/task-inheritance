interface IPersonData {
    name: string;
    secondName: string;
    age: number;
}

interface IStudentData extends IPersonData {
    phone: string;
}

/*
1. Напишите конструктор, который принимает в качестве параметра объект с интерфейсом IPersonData
и возвращающий объект, соответствующий интерфейсу IPersonData
*/
export class Person {
    readonly _name: string;
    readonly _secondName: string;
    readonly _age: number;

    constructor(data: IPersonData) {
        this._name = data.name;
        this._secondName = data.secondName;
        this._age = data.age;
    }

    // 2. Добавьте метод getData(), возвращающий объект, соответствующий интерфейсу IPersonData
    getData(): IPersonData {
        return {
            name: this._name,
            secondName: this._secondName,
            age: this._age,
        };
    }
}

/*
1. Напишите конструктор, который принимает в качестве параметра объект с интерфейсом IStudentData
2. Добавьте метод getData(), возвращающий объект, соответствующий интерфейсу IStudentData
*/
export class Student extends Person {
    readonly _phone: string;

    constructor(data: IStudentData) {
        // Вызываем конструктор родительского класса, передавая ему данные
        super(data);
        this._phone = data.phone;
    }

    // Переопределяем метод getData, чтобы он возвращал данные студента (с телефоном)
    getData(): IStudentData {
        return {
            ...super.getData(), // Берем данные из родителя (name, secondName, age)
            phone: this._phone, // Добавляем телефон
        };
    }
}
