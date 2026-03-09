const mongoose = require('mongoose');

const BiodataSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

    // Personal Details
    name: String,
    gender: String,
    dob: String,
    age: Number,
    height: String,
    religion: String,
    caste: String,
    motherTongue: String,
    maritalStatus: String,
    nationality: String,

    // Contact Details
    phone: String,
    email: String,
    address: String,
    hideContact: Boolean,

    // Family Details
    fatherName: String,
    fatherProfession: String,
    motherName: String,
    motherProfession: String,
    siblings: String,
    familyType: String,
    nativePlace: String,

    // Education & Profession
    qualification: String,
    university: String,
    profession: String,
    company: String,
    income: String,

    // Horoscope
    rashi: String,
    nakshatra: String,
    gotra: String,
    timeOfBirth: String,
    placeOfBirth: String,

    // Photo URL (String placeholder for prototype constraints)
    photo: String,

    updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Biodata', BiodataSchema);
