import React, { createContext, useState } from "react";

export const BiodataContext = createContext();

export const BiodataProvider = ({ children }) => {
    const [data, setData] = useState({
        name: "",
        gender: "",
        dob: "",
        age: "",
        height: "",
        religion: "",
        caste: "",
        motherTongue: "",
        maritalStatus: "",
        nationality: "Indian",

        phone: "",
        email: "",
        address: "",
        hideContact: false,

        fatherName: "",
        fatherProfession: "",
        motherName: "",
        motherProfession: "",
        siblings: "",
        familyType: "",
        nativePlace: "",

        qualification: "",
        university: "",
        profession: "",
        company: "",
        income: "",

        rashi: "",
        nakshatra: "",
        gotra: "",
        timeOfBirth: "",
        placeOfBirth: "",

        photo: null
    });

    return (
        <BiodataContext.Provider value={{ data, setData }}>
            {children}
        </BiodataContext.Provider>
    );
};
