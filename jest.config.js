// Run the tests in a time zone with summer time, where a day can be 23 or 25 hours long
process.env.TZ = 'Africa/Cairo';

module.exports = {
    globals: {
        "ts-jest": {
            tsConfig: "./tests/tsconfig.jest.json",
        }
    },
    preset: 'ts-jest',
    testEnvironment: 'node'
};
