import {faker} from '@faker-js/faker'

function generateEconomicCode() {
    return faker.string.numeric(12);
}

export function generateRandomJob() {

    return {
       jobTitle:faker.person.jobTitle(),
        jobArea:faker.person.jobArea(),
        jobDescriptor:faker.person.jobDescriptor(),
        jobType:faker.person.jobType(),
        jobTitlePattern:faker.lorem.word(),
        eCode: generateEconomicCode(),
    }
}