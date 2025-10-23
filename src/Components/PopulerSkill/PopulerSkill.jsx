import React from "react";
import PopulerCourseCard from "../CourseCard/populerCourseCard";

const PopulerSkill = ({ data }) => {
//   console.log(data);
  const  populerSkills = data.filter(skill=>skill.popular === true)
//   console.log(populerSkills);

  return (
    <div>
      <h2 className="text-center text-2xl font-bold">Populer Courses</h2>
      <div className="grid grid-cols-1 my-8 md:grid-cols-2 container mx-auto lg:grid-cols-3 gap-4">
        {populerSkills.map((populer) => (
          <PopulerCourseCard
            key={populer.skillId}
            populer={populer}
          ></PopulerCourseCard>
        ))}
      </div>
    </div>
  );
};

export default PopulerSkill;
