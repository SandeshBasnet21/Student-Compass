import React from "react";
import ProfileHeader from "../ui/ProfileHeader";
import ProfileCard from "../ui/ProfileCard";
import Button from "../ui/MyProfileButton";

const Profile = () => {
  return (
    <div className="md:p-8 bg-gray-50 w-200">
      <h1 className="text-xl font-semibold mb-1">My Profile</h1>
      <p className="text-gray-500 text-sm mb-6">
        Manage your personal information
      </p>

      {/* Header */}
      <ProfileHeader />

      {/* Personal Information */}
      <ProfileCard title="Personal Information">
        <div className=" grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div>
            <p className="text-gray-500">Full Name</p>
            <p className="font-medium">Alex Student</p>
          </div>

          <div>
            <p className="text-gray-500">Email</p>
            <p className="font-medium">alex.student@email.com</p>
          </div>

          <div>
            <p className="text-gray-500">Phone</p>
            <p className="font-medium">+1 (555) 123-4567</p>
          </div>

          <div>
            <p className="text-gray-500">Date of Birth</p>
            <p className="font-medium">March 15, 1999</p>
          </div>

          <div>
            <p className="text-gray-500">Nationality</p>
            <p className="font-medium">Indian</p>
          </div>

          <div>
            <p className="text-gray-500">Passport Number</p>
            <p className="font-medium">K12345678</p>
          </div>
        </div>

        {/* Mobile Save Button */}
        <div className="mt-6 md:hidden">
          <Button className="w-full" onClick={() => {}}>
            Save Changes
          </Button>
        </div>
      </ProfileCard>

      {/* Education Details */}
      <ProfileCard title="Education Details">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div>
            <p className="text-gray-500">Highest Qualification</p>
            <p className="font-medium">Bachelor's in Computer Science</p>
          </div>

          <div>
            <p className="text-gray-500">University</p>
            <p className="font-medium">University of Delhi</p>
          </div>

          <div>
            <p className="text-gray-500">GPA</p>
            <p className="font-medium">3.7 / 4.0</p>
          </div>

          <div>
            <p className="text-gray-500">Year of Graduation</p>
            <p className="font-medium">2023</p>
          </div>
        </div>
        <div className="mt-6 md:hidden">
          <Button className="w-full" onClick={() => {}}>
            Save Changes
          </Button>
        </div>
      </ProfileCard>
    </div>
  );
};

export default Profile;
