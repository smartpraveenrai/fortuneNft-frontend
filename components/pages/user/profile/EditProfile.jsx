"use client";

import React, { useRef, useState } from 'react';
import TextInput from '@/components/common/ui/input/TextInput';
import Button from '@/components/common/ui/input/Button';
// import PageTitle from '@/components/common/ui/pagetitle/PageTitle';
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { sendProfileUpdateOtp, updateCustomerProfile } from "@/services/customerService";
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { useFetchAuthprofile } from '@/services/authService';
import Loader from '@/components/common/ui/Loader';
import moment from 'moment';
import ResendOtpButton from '@/components/common/ui/input/OtpSendButton';
import { FaPaste } from 'react-icons/fa6';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
// import ImageCropper from '../ImageCropper';
import Image from 'next/image';
// import Avatar from '@/components/common/ui/Avtar';
import { UPLOAD_PATH_URL } from '@/libs/api/const';
import ImageCropper from '@/components/common/ui/ImageCropper';
import Avatar from '@/components/common/ui/Avatar';
import PageTitle from '@/components/common/ui/pagetitle/Pagetitle';

// ✅ Zod Validation Schema
const validationSchema = z.object({
  firstname: z.string().min(1, 'First name is required.'),
  lastname: z.string().min(1, 'Last name is required.'),
  emailAddress: z.string().email('Invalid email.').optional(),
  phone: z.string().min(10, 'Phone number is required.'),
  dateOfBirth: z.string().min(1, 'Date of birth is required.'),
  walletaddress: z.string().min(1, 'Wallet address is required.'),
  otp: z.string().length(6, 'OTP must be 6 digits.'),
  profileimage: z.string(),
});

const EditForm = ({ defaultValues }) => {
  const router = useRouter();

  const [otpSendStatus, setOtpSendStatus] = useState(false);
  const [btnLoader, setBtnLoader] = useState({ otp: false, formSubmit: false });

  // 🖼️ Image States
  const [profileImage, setProfileImage] = useState(null);
  const [showCropper, setShowCropper] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const fileInputRef = useRef(null);
  const triggerFileInput = () => fileInputRef.current?.click();

  // React Hook Form
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
    reset
  } = useForm({
    resolver: zodResolver(validationSchema),
    defaultValues
  });

  // Handle Image Change
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setSelectedImage(reader.result);
      setShowCropper(true);
    };
    reader.readAsDataURL(file);
  };

  // Send OTP
  const sendOtp = async () => {
    try {
      setBtnLoader(prev => ({ ...prev, otp: true }));
      await sendProfileUpdateOtp();
      toast.success('OTP sent to your email.');
      setOtpSendStatus(true);
    } catch {
      toast.error('Failed to send OTP.');
    } finally {
      setBtnLoader(prev => ({ ...prev, otp: false }));
    }
  };

  // Submit Form
  const onSubmit = async (data) => {
    try {
      setBtnLoader(prev => ({ ...prev, formSubmit: true }));

      const formData = new FormData();

      Object.entries(data).forEach(([key, value]) => {
        formData.append(key, value);
      });

      if (profileImage?.startsWith('data:image')) {
        const blob = await fetch(profileImage).then(res => res.blob());
        formData.append('profileImage', blob, "profile.jpg");
      }

      await updateCustomerProfile(formData);

      toast.success('Profile updated!');
      reset();
      router.push('/user/profile');

    } catch (err) {
      const message = err?.response?.data?.message ?? "Failed to update profile.";
      toast.error(message);
    } finally {
      setBtnLoader(prev => ({ ...prev, formSubmit: false }));
    }
  };

  return (
 

      <div className="flex min-h-full w-full justify-center px-4">
        <div className="flex w-full flex-col items-center">

          <div className="formwrapper py-7 w-full">
            <PageTitle title="Edit Profile" />

            <form onSubmit={handleSubmit(onSubmit)} className="mx-auto my-8">

              {/* Profile Image Upload */}
              <div className="mb-4">
                {(profileImage || defaultValues.profileimage) ? (
                  <Image
                    src={profileImage || `${UPLOAD_PATH_URL}${defaultValues.profileimage}`}
                    alt="Profile Preview"
                    width={100}
                    height={100}
                    className="rounded-full object-cover mb-2 cursor-pointer"
                    onClick={triggerFileInput}
                  />
                ) : (
                  <div className="w-[100px] h-[100px] mb-2 cursor-pointer" onClick={triggerFileInput}>
                    <Avatar image={defaultValues.profileimage} size={100} />
                  </div>
                )}

                <input
                  type="file"
                  ref={fileInputRef}
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </div>

              {showCropper && selectedImage && (
                <ImageCropper
                  image={selectedImage}
                  onCancel={() => setShowCropper(false)}
                  onCropComplete={(cropped) => {
                    setProfileImage(cropped);
                    setShowCropper(false);
                  }}
                />
              )}

              {/* Inputs */}
              <TextInput
                label="First Name"
                name="firstname"
                placeholder="Enter first name"
                register={register}
                error={errors.firstname}
              />

              <TextInput
                label="Last Name"
                name="lastname"
                placeholder="Enter last name"
                register={register}
                error={errors.lastname}
              />

              {/* Phone Input */}
              <Controller
                name="phone"
                control={control}
                render={({ field }) => (
                  <PhoneInput
                    {...field}
                    country="in"
                    onChange={field.onChange}
                    inputClass="countrycodeinput !w-full !py-7 !pl-12 !pr-2 bg-jacarta-700"  
                    containerClass="!w-full" 
                    placeholder="Enter phone number" 
                  />
                )}
              />
              {errors.phone && (
                <p className="text-red-500">{errors.phone.message}</p>
              )}

              {/* Wallet Address (With Paste Icon) */}
              {/* <div className="relative mt-4">
                <FaPaste
                  className="absolute text-[18px] right-4 z-10 top-1/2 text-white cursor-pointer"
                  onClick={async () => {
                    try {
                      const text = await navigator.clipboard.readText();
                      setValue("walletaddress", text);
                      toast.success("Pasted from clipboard!");
                    } catch {
                      toast.error("Failed to read clipboard.");
                    }
                  }}
                />

                <TextInput
                  label="Wallet Address"
                  name="walletaddress"
                  placeholder="Enter wallet address"
                  register={register}
                  error={errors.walletaddress}
                />
              </div> */}

              <TextInput
                label="DOB"
                type="date"
                name="dateOfBirth"
                placeholder="Enter date of birth"
                register={register}
                error={errors.dateOfBirth}
              />

              {otpSendStatus && (
                <TextInput
                  label="OTP"
                  name="otp"
                  type="number"
                  placeholder="Enter OTP"
                  register={register}
                  error={errors.otp}
                />
              )}

              {otpSendStatus && (
                <Button
                  text="Update"
                  btnStyle="btn-normal"
                  type="submit"
                  className="w-full"
                  isLoading={btnLoader.formSubmit}
                />
              )}

              <ResendOtpButton
                onResend={sendOtp}
                isLoading={btnLoader.otp}
              />

            </form>
          </div>
        </div>
      </div>
   
  );
};


// Fetch Profile
const EditProfile = () => {
  const { data, isLoading } = useFetchAuthprofile();

  return isLoading ? (
    <Loader />
  ) : (
    <EditForm
      defaultValues={{
        firstname: data?.data?.firstName || "",
        lastname: data?.data?.lastName || "",
        emailAddress: data?.data?.emailAddress || "",
        phone: data?.data?.phoneNumber || "",
        dateOfBirth: moment(data?.data?.dateOfBirth).format("YYYY-MM-DD") || "",
        walletaddress: data?.data?.walletAddress || "",
        profileimage: data?.data?.profileimage || "",
        otp: ""
      }}
    />
  );
};

export default EditProfile;
