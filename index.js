// 1-misol

// const promise1 = new Promise((resolve, reject) => {
// 	setTimeout(() => {
// 		resolve('Promise 1 bajarildi (3 soniya)')
// 	}, 3000)
// })

// const promise2 = new Promise((resolve, reject) => {
// 	setTimeout(() => {
// 		resolve('Promise 2 bajarildi (1 soniya)')
// 	}, 1000)
// })

// const promise3 = new Promise((resolve, reject) => {
// 	setTimeout(() => {
// 		resolve('Promise 3 bajarildi (2 soniya)')
// 	}, 2000)
// })

// Promise.race([promise1, promise2, promise3])
// 	.then(result => {
// 		console.log('Birinchi natija:', result)
// 	})
// 	.catch(error => {
// 		console.log('Xatolik:', error)
// 	})

// 2-misol

// class Animal {
// 	constructor(name) {
// 		if (this.constructor === Animal) {
// 			throw new Error('Animal abstract class, undan obyekt olib bo‘lmaydi')
// 		}
// 		this.name = name
// 	}

// 	makeSound() {
// 		throw new Error('makeSound methodi voris classda ha yozilishi shart')
// 	}
// }

// class Dog extends Animal {
// 	makeSound() {
// 		return 'Vov vov'
// 	}
// }

// class Cat extends Animal {
// 	makeSound() {
// 		return 'Miyov'
// 	}
// }

// class Cow extends Animal {
// 	makeSound() {
// 		return 'Muuu'
// 	}
// }

// const dog = new Dog('Rex')
// const cat = new Cat('Murka')
// const cow = new Cow('Molly')

// console.log(dog.name, '-', dog.makeSound())
// console.log(cat.name, '-', cat.makeSound())
// console.log(cow.name, '-', cow.makeSound())

// 3-misol

// class myClass {
// 	static add(a, b) {
// 		return a + b
// 	}

// 	static isEven(number) {
// 		return number % 2 === 0
// 	}

// 	static getArrLength(array) {
// 		return array.length
// 	}
// }

// console.log(myClass.add(4, 6))
// console.log(myClass.isEven(8))
// console.log(myClass.getArrLength([1, 14, 25, 65, 8]))

// 4-misol

class User {
	#password

	constructor(username, password) {
		this.username = username
		this.#password = password
	}

	changePassword(newPass) {
		if (newPass.length < 6) {
			console.log('Parol juda qisqa')
		} else {
			this.#password = newPass
		}
	}

	checkPassword(pass) {
		return this.#password === pass
	}
}

const user = new User('shixnazar', '123456')
console.log(user.checkPassword('123456'))
