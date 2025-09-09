module.exports = {
  multipleMongooseToObject: (mongooses) =>
    mongooses.map((doc) => doc?.toObject?.() ?? doc),

  mongooseToObject: (doc) =>
    doc?.toObject?.() ?? doc,
};
