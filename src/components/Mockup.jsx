import { MOCKS } from '../constants';

// Browser frame around a drawn illustration. MOCKS is static markup from our own constants.
const Mockup = ({ mock, slug }) => (
  <div className="browser" aria-hidden="true">
    <div className="bar2"><i /><i /><i /><span>{slug}</span></div>
    <div className="viewport" dangerouslySetInnerHTML={{ __html: MOCKS[mock] }} />
  </div>
);

export default Mockup;
