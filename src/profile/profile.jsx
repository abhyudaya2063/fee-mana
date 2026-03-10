import React from 'react'

const Profile = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-400 to-green-400 p-10">

      {/* Title */}
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-purple-700">
          Student Profile Page Design Example
        </h1>
        <p className="text-gray-700">
          A responsive student profile page design.
        </p>
      </div>

      {/* Main Container */}
      <div className="flex gap-8">

        {/* Left Card */}
        <div className="bg-white w-[300px] rounded-xl shadow-md p-6 text-center">

          <img
            src="https://i.pravatar.cc/150"
            alt="student"
            className="w-28 h-28 rounded-full mx-auto mb-4"
          />

          <h2 className="font-bold text-lg">
            Ishmam Ahasan Samin
          </h2>

          <div className="text-left mt-6 text-gray-600">
            <p>Student ID: 321000001</p>
            <p>Class: 4</p>
            <p>Section: A</p>
          </div>
        </div>


        {/* Right Section */}
        <div className="flex-1 space-y-6">

          {/* General Information */}
          <div className="bg-white rounded-xl shadow-md p-6">

            <h2 className="font-bold text-lg mb-4">
              General Information
            </h2>

            <table className="w-full">
              <tbody className="space-y-2">

                <tr className="border-b">
                  <td className="py-2 font-medium">Roll</td>
                  <td>125</td>
                </tr>

                <tr className="border-b">
                  <td className="py-2 font-medium">Academic Year</td>
                  <td>2020</td>
                </tr>

                <tr className="border-b">
                  <td className="py-2 font-medium">Gender</td>
                  <td>Male</td>
                </tr>

                <tr className="border-b">
                  <td className="py-2 font-medium">Religion</td>
                  <td>Group</td>
                </tr>

                <tr>
                  <td className="py-2 font-medium">Blood</td>
                  <td>B+</td>
                </tr>

              </tbody>
            </table>

          </div>


          {/* Other Information */}
          <div className="bg-white rounded-xl shadow-md p-6">

            <h2 className="font-bold text-lg mb-3">
              Other Information
            </h2>

            <p className="text-gray-600">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Profile