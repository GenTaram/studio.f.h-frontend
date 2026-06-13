import { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  body {
    background-color: #050505; /* 아주 어두운 검정 */
    color: #ffffff; /* 기본 글자색 흰색 */
    font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
    overflow-x: hidden;
  }
  a {
    color: #ffffff;
    text-decoration: none;
  }
  ul, li {
    list-style: none;
  }
`;

export default GlobalStyle;