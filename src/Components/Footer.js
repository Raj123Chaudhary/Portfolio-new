import React from 'react';
import {FaGithub, FaLinkedin} from "react-icons/fa";
import {GrMail} from "react-icons/gr";
import {SiLeetcode} from "react-icons/si"

const Footer = () => {
  return (
    <footer>
      <h4>Developed by Raj Pal Chaudhary</h4>
      <h4>Copyright &copy; 2023 RP</h4>
      <div className='footerLinks'>
        <a href="https://github.com/Raj123Chaudhary" target='_blank'><FaGithub/></a>
        <a href="https://www.linkedin.com/in/raj-pal-chaudhary-251598251/" target='_blank'><FaLinkedin/></a>
        <a href='mailTo:raj656894@gmail.com' target='_blank'><GrMail/></a>
        {/* <a href="https://leetcode/" target="_blank"><SiLeetcode/></a> */}
      </div>
    </footer>
  )
}

export default Footer