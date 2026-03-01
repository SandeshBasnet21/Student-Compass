import React from "react";
import Button from "./MyProfileButton";

interface ProfileCardProps {
  title: string;
  children: React.ReactNode;
  showButton?: boolean;
}

const ProfileCard = ({
  title,
  children,
  showButton = true,
}: ProfileCardProps) => {
  return (
    <div className=" bg-white rounded-2xl shadow-sm p-6 mt-6 ">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-gray-800">{title}</h3>
        {showButton && <Button variant="primary">Edit</Button>}
      </div>

      {children}
    </div>
  );
};

export default ProfileCard;
