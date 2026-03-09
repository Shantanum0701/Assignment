import React, { useContext } from 'react';
import { BiodataContext } from '../context/BiodataContext';

const PhotoUpload = () => {
    const { data, setData } = useContext(BiodataContext);

    const handlePhoto = (e) => {
        const file = e.target.files[0];
        if (file) {
            const imageURL = URL.createObjectURL(file);
            setData({ ...data, photo: imageURL });
        }
    };

    return (
        <div className="flex flex-col items-center sm:flex-row gap-6">
            <div className="w-32 h-32 rounded-full border-4 border-gray-100 overflow-hidden bg-gray-50 flex items-center justify-center shadow-inner shrink-0">
                {data.photo ? (
                    <img src={data.photo} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                    <span className="text-gray-400 text-sm text-center">No Photo</span>
                )}
            </div>
            <div className="flex-1 w-full">
                <label className="block text-sm font-medium text-gray-700 mb-2">Upload Profile Picture</label>
                <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhoto}
                    className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-pink-600 transition cursor-pointer"
                />
                <p className="mt-2 text-xs text-gray-500">Square images work best. Max 2MB.</p>
            </div>
        </div>
    );
};

export default PhotoUpload;
