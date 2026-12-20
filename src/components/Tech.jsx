import { BallCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { styles } from '../styles';
import { technologies } from "../constants";

const Tech = () => {
  return (
    <>
      <h1 className={styles.sectionHeadText}>Technical Skills</h1>
      <div className="flex flex-row flex-wrap justify-center gap-10">
        {
          technologies.map((technology) => (
            <div className="w-28 h-28" key={technology.name}>
              {technology.name === "AWS" ? (
                <div className="flex h-full w-full items-center justify-center rounded-full bg-[#fff8eb]">
                  <img
                    src={technology.icon}
                    alt="AWS"
                    className="h-20 w-20 object-contain"
                  />
                </div>
              ) : (
                <BallCanvas icon={technology.icon} />
              )}
            </div>
          ))
        }
      </div>
    </>
  )
}

export default SectionWrapper(Tech, "");