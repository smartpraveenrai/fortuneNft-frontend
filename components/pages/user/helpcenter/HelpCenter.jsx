"use client";
import React, { useEffect, useState } from "react";
import PageTitle from "@/components/common/ui/pagetitle/Pagetitle";
import SelectInput from "@/components/common/ui/input/Select";
import TextAreaInput from "@/components/common/ui/input/TextAreaInput";
import Button from "@/components/common/ui/input/Button";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useSendHelpRequest } from "@/services/helpCenterService";
// import HelpRequestList from "./HelpCenterList";
import { helpCenterCategories } from "@/app/config/helpCenterOptions";
import ImageUploader from "@/components/common/ui/ImageUploader";
import HelpRequestList from "./HelpCenterList";
// import { helpCenterCategories } from "@/config/helpCenterOptions";

const HelpCenter = () => {
  const [subcategories, setSubcategories] = useState([]);
  const [refreshHelpList, setRefreshHelpList] = useState(1);
  const [image, setImage] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm();

  const SelcetedCategory = watch("category");

  const onSuccess = () => {
    toast.success("Help request sent successfully.");
    reset();
    setRefreshHelpList((ct) => ct + 1);
  };

  const onError = (err) => {
    const message =
      err?.response?.data?.message ??
      "Help request send failed. Please try again.";
    toast.error(message);
  };

  const { mutate, isPending } = useSendHelpRequest({ onError, onSuccess });

  const onSubmit = (value) => mutate({ ...value, screenshot: image });

  const handdeFileChnage = (file) => setImage(file);

  const getSubcategories = () => {
    const category = helpCenterCategories.find(
      (cat) => cat.value === SelcetedCategory
    );
    setSubcategories(category ? category.subcategories : []);
  };

  useEffect(() => {
    getSubcategories();
  }, [watch("category")]);

  return (
    <>
      <div className="container mx-auto mt-8 px-8">
        <div className="mb-4">
          <PageTitle title="Help Center" />
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div>
            <SelectInput
              name="category"
              label="Select Category"
              options={helpCenterCategories.map((ct) => ({
                label: ct.label,
                value: ct.value,
              }))}
              register={register}
              error={errors.category}
            />
          </div>

          <div>
            <SelectInput
              name="subcategory"
              label="Select Sub Category"
              options={subcategories}
              register={register}
              error={errors.subcategory}
            />
          </div>

          <div className="mb-6">
            <TextAreaInput
              name="message"
              label="Message"
              register={register}
              error={errors.message}
            />
          </div>

          <div>
            <div className="mb-1 text-[11px] dark:text-white text-jacarta-700">Upload</div>

            <div className="border border-jacarta-100 bg-white transition-shadow hover:shadow-lg dark:border-jacarta-700 dark:bg-jacarta-700 relative w-full min-h-28 rounded-md flex items-center justify-center p-4 mb-8 text-sm">
              <ImageUploader handdleImageSelect={handdeFileChnage} />
            </div>
          </div>

          <div>
            <Button
              type="submit"
              text="Submit Ticket"
              className="w-full h-14 rounded-md bg-green-600 dark:text-white text-jacarta-700 px-4 py-2 text-sm hover:bg-green-700"
              isLoading={isPending}
            />
          </div>
        </form>

        <div className="mt-12">
          <h3 className="dark:text-white text-jacarta-700 text-[12px]">Your Ticket(s)</h3>
          <HelpRequestList refresh={refreshHelpList} />
        </div>
      </div>
    </>
  );
};

export default HelpCenter;
