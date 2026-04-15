"use client";

import { useFetchTicketDetails, useReplyTicket } from "@/services/helpCenterService";
import React, { useEffect, useRef, useState } from "react";
import Loader from "@/components/common/ui/Loader";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import TextAreaInput from "@/components/common/ui/input/TextAreaInput";
import toast from "react-hot-toast";
import { IoArrowBack } from "react-icons/io5";
import Link from "next/link";
import { dateTimeFormat } from "@/utlis";
import { useParams } from "next/navigation";

const validationSchema = z.object({
  message: z.string().min(1, "Please type a message."),
});

export default function HelpChat() {
  const params = useParams();
  const chatId = params.id;
  // console.log("CHAT ID:", chatId);

  const [loader, setLoader] = useState(false);
  const scrollRef = useRef(null);

  const { data, isLoading, refetch } = useFetchTicketDetails(chatId);
  const { mutateAsync: ticketReply } = useReplyTicket();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(validationSchema),
  });

  const ticket = data?.ticket;

  useEffect(() => {
    if (chatId) refetch();
  }, [chatId]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [data]);

  const onSubmit = async (values) => {
    try {
      setLoader(true);

      await ticketReply({
        ticketId: chatId,
        body: values,
      });

      reset();
      await refetch();
      toast.success("Reply sent successfully");
    } catch (err) {
      const message =
        err?.response?.data?.message || err?.message || "Reply failed";
      toast.error(message);
    } finally {
      setLoader(false);
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-md mx-auto p-6 text-center rounded-lg my-10">
        <Loader />
      </div>
    );
  }

  if (!ticket) {
    return (
      <div className="max-w-md mx-auto p-6 text-center border rounded-lg shadow text-slate-950 text-jacarta-700 dark:text-white my-10">
        No Ticket Found
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto shadow-md rounded-lg overflow-hidden px-5 my-10 border dark:border-jacarta-600 border-jacarta-100 mb-2 bg-jacarta-50 dark:bg-jacarta-700 ">

      {/* Header */}
      <div className="py-4 border-b relative border-gray-400 flex items-end">
        <Link href="/user/helpcenter">
          <IoArrowBack size={22} className="absolute top-1.5 -right-0 cursor-pointer dark:text-white text-jacarta-700" />
        </Link>

        <div>
          <div className="text-sm font-semibold text-accent">
            {ticket._id ? `Ticket# ${ticket._id}` : "Ticket Details"}
          </div>

          <div className="text-lg font-bold dark:text-white text-jacarta-700">
            {ticket.message.length > 30
              ? ticket.message.slice(0, 30) + "..."
              : ticket.message}
          </div>
        </div>

        {ticket.status && (
          <span className="bg-accent text-white rounded-full text-xs font-semibold px-2 py-1 ml-5">
            {ticket.status}
          </span>
        )}
      </div>

      {/* Chat Area */}
      <div
        className="chatarea py-4 space-y-6 max-h-[400px] overflow-y-auto text-slate-950 px-2"
        ref={scrollRef}
      >
        {/* Customer Original Message */}
        <div className="flex border-dashed border-b dark:border-white/40 border-jacarta-700 pb-4">
          <div className="">
            <div className="text-sm font-semibold dark:text-white text-jacarta-700">
              {ticket.customer?.name || "Customer"}
            </div>

            <p className="text-sm whitespace-pre-wrap dark:text-white/80 text-jacarta-700">
              {ticket.message}
            </p>

            <div className="text-[11px] text-slate-950/40 font-semibold mt-1 dark:text-white/70 text-jacarta-700">
              {dateTimeFormat(ticket.createdAt)}
            </div>
          </div>
        </div>

        {/* Replies */}
        {ticket.replies &&
          ticket.replies.map((reply) => (
            <div
              key={reply._id}
              className={`flex w-full text-end border-dashed border-b dark:border-white border-jacarta-700 pb-4 ${
                reply.admin === 0 ? "justify-end text-end" : "justify-start text-start"
              }`}
            >
              <div className="text-slate-950 p-0 w-full">
                <div className="text-sm font-bold">
                  {reply.admin === 0 ? "You" : "Customer Support"}
                </div>

                <p className="text-sm whitespace-pre-wrap text-slate-950/90">
                  {reply.message}
                </p>

                <div className="text-[11px] text-slate-950/40 font-semibold mt-1">
                  {dateTimeFormat(reply.createdAt)}
                </div>
              </div>
            </div>
          ))}
      </div>

      {/* Reply Form */}
      {ticket.status !== "Resolved" && (
        <form onSubmit={handleSubmit(onSubmit)} className="pb-4">
          <TextAreaInput
            name="message"
            label="Reply"
            register={register}
            error={errors.message}
            className="border-1 border-white  text-black mb-6 border-jacarta-300"
            labelstyle="text-black font-semibold text-[12px] mb-2"
          />

          <button
            type="submit"
            disabled={loader}
            className="w-full bg-accent text-white font-semibold py-2 rounded hover:bg-accent-dark cursor-pointer"
          >
            {loader ? "Sending..." : "Submit"}
          </button>
        </form>
      )}
    </div>
  );
}
