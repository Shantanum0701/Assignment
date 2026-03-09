import React, { useContext } from 'react';
import { BiodataContext } from '../context/BiodataContext';

const InputField = ({ label, name, data, setData, placeholder }) => (
    <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
        <input
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
            value={data[name]}
            placeholder={placeholder}
            onChange={(e) => setData({ ...data, [name]: e.target.value })}
        />
    </div>
);

const EducationForm = () => {
    const { data, setData } = useContext(BiodataContext);

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField label="Highest Qualification" name="qualification" data={data} setData={setData} placeholder="E.g. B.Tech in Computer Science" />
                <InputField label="College / University" name="university" data={data} setData={setData} placeholder="E.g. IIT Delhi" />
                <InputField label="Profession / Occupation" name="profession" data={data} setData={setData} placeholder="E.g. Software Engineer" />
                <InputField label="Company / Organization" name="company" data={data} setData={setData} placeholder="E.g. Google" />
                <InputField label="Annual Income (Optional)" name="income" data={data} setData={setData} placeholder="E.g. 15 LPA" />
            </div>
        </div>
    );
};

export default EducationForm;
