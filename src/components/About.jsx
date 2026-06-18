import { motion } from "framer-motion";
const About = () => {
  const contentAnimation = {
  hidden: {
    x: -40,
    opacity: 0,
  },
  show: {
    x: 0,
    opacity: 1,
  },
};
  return (
    <motion.div
      className="w-full bg-[#0F172A] text-white px-6 md:px-16 py-16 flex flex-col items-center  md:text-start space-y-3"
    >
      <h2 className="text-3xl md:text-5xl font-bold text-[#38BDF8] mb-6">
        About Me
      </h2>
      <motion.div
        variants={contentAnimation}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.3 }}
        transition={{
          duration: 0.8,
          delay: 0.2,
        }}
        className="flex flex-col gap-4 max-w-3xl text-center"
      >
        <p className="text-gray-300 text-base  md:text-lg leading-6  mx-auto">
          Hi, I'm Ijaz Ahmed, an aspiring MERN Stack Developer passionate about
          building modern and responsive web applications.
        </p>
        <p className="text-gray-300 text-base md:text-lg leading-6  mx-auto">
          I enjoy turning ideas into real-world projects using MongoDB,
          Express.js, React, and Node.js. I focus on writing clean code and
          creating user-friendly interfaces.
        </p>
        <p className="text-gray-300 text-base md:text-lg leading-6  mx-auto">
          Currently, I am improving my skills in full-stack development and
          working on real projects to gain practical experience.
        </p>
        <p className="text-gray-300 text-base md:text-lg leading-6  mx-auto">
          My goal is to become a professional MERN Stack Developer and
          contribute to impactful web applications in the future.
        </p>
      </motion.div>
    </motion.div>
  );
};
export default About;
