module.exports = {
  default: {
    require: [
      "./mainTest1/**/*.ts"
    ],
    parallel: 3,          // number of workers
    requireModule: ["ts-node/register"],
    format: ["progress"],
    publishQuiet: true
  }
};
