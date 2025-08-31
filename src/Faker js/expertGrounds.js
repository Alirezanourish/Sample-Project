import {faker} from '@faker-js/faker'

export function generateExpertGrounds() {

    return {
        drug: faker.science.chemicalElement(),
        food: faker.food.dish(),
        car: faker.vehicle.vehicle(),
        profile: faker.image.avatar(),
        passway: faker.internet.password(),
    }
}