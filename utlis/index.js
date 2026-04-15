import toast from "react-hot-toast";
import moment from 'moment';

import Ambassador from '../public/rank/AMBASSADOR.png'
import Champion from '../public/rank/CHAMPION.png'
import Crown from '../public/rank/CROWN-AMBASSADOR.png'
import Executive from '../public/rank/EXECUTIVE.png'
import Navigator from '../public/rank/NAVIGATOR.png'
import Pioneer from '../public/rank/PIONEER.png'
import { StaticImageData } from "next/image";


export const rankBadges = {
  Starter: { name: "Starter", image: Executive },
  Achiever: { name: "Achiever", image: Champion },
  Leader: { name: "Leader", image: Navigator },
  Director: { name: "Director", image: Pioneer },
  Crown: { name: "Crown", image: Ambassador },
 
};

export function getRankDetails(rankKey) {
  return rankBadges[rankKey] || null;
}



export function generateCaptcha() {
  const num1 = Math.floor(Math.random() * 10) + 1; // 1 to 10
  const num2 = Math.floor(Math.random() * 10) + 1; // 1 to 10

  const question = `${num1} + ${num2}`;
  const answer = num1 + num2;

  return { question, answer };
}

export const isOver18YearsOld = (dateString) => {
  const today = new Date();
  const birthDate = new Date(dateString);

  // Calculate age
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();

  // Adjust age if birthday hasn't occurred yet this year
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }

  return age >= 18;
};

export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    toast.success("Copy successfully");
    return true;
  } catch (err) {
    console.error("Failed to copy text: ", err);
    return false;
  }
};

export function formatAmountToMillions(amount) {
  const inMillions = amount / 1_000_000;

  // Format to 2 decimal places and include commas
  const formatted = inMillions.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return `${formatted}M`;
}

export function dateTimeFormat(value) {
  return moment(value).format('D MMMM YYYY, h:mm A');
}
export function dateFormat(value) {
  return moment(value).format('DD MMMM YYYY');
}
export function formatDateTime(value) {
  if (!value) return "-";
  return moment(value).format("DD MMM YYYY ,   hh:mm:ss A");
}



export const extractYouTubeId = (url) => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
};

export const getYouTubeThumbnailUrl = (videoId, quality) => {
  return `https://img.youtube.com/vi/${videoId}/${quality}.jpg`;
};

export const maskEmail = (email) => {
  const [localPart, domain] = email.split("@");

  if (!localPart || !domain) return email;

  // Show first 2 characters, mask the rest (at least 2 *)
  const visibleLength = Math.min(2, localPart.length);
  const visible = localPart.slice(0, visibleLength);
  const maskedLength = Math.max(2, localPart.length - visibleLength);
  const masked = "*".repeat(maskedLength);

  return `${visible}${masked}@${domain}`;
};

export const maskWallet = (text) => {
  if (!text || text.length <= 10) return text; // Return as-is if too short to mask
  
  const firstFive = text.slice(0, 5);
  const lastFive = text.slice(-5);
  
  return `${firstFive}****${lastFive}`; // Always shows exactly 4 stars in middle
};
