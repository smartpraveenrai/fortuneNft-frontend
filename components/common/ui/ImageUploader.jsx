import React, { useState } from "react";

const ImageUploader = ({ handdleImageSelect }) => {
    const [image, setImage] = useState(null);

    const handleImageChange = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImage(reader.result);
            };
            reader.readAsDataURL(file);
            handdleImageSelect(file);
        }
    };

    const handleReset = () => {
        setImage(null);
        handdleImageSelect(null); // optional, but recommended
    };

    return (
        <div className="flex items-center gap-6">
            {image ? (
                <div className="flex flex-col gap-4">
                    <img className="w-40 h-40" src={image} alt="preview" />

                    <span
                        className="text-md capitalize text-white bg-accent flex items-center justify-center rounded-md max-w-[150px] cursor-pointer px-4 py-2"
                        onClick={handleReset}
                    >
                        Remove
                    </span>
                </div>
            ) : (
                <div>
                    <label
                        htmlFor="image_uploader"
                        className="uploadbtn bg-accent text-white px-4 py-2 rounded-md max-w-[150px] w-[150px] h-[40px] content-center text-center cursor-pointer"
                    >
                        Browse File
                    </label>

                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                        id="image_uploader"
                    />
                </div>
            )}
        </div>
    );
};

export default ImageUploader;
