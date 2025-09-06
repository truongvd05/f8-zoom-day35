import style from './Button.module.scss'

import Button from '../../components/Button';

function Buttons() {
  return (
    <>
      <Button btn>Click me</Button>
      <Button btn  primary>Primary Button</Button>
      <Button btn href="https://google.com" target="_blank">Go to Google</Button>
      <Button btn size="small">Small</Button>
      <Button btn size="normal">Medium</Button>  
      <Button btn size="large">Large</Button>
      <Button btn bordered>Bordered</Button>
      <Button btn rounded>Rounded</Button>
      <Button btn primary rounded>Primary Rounded</Button>
      <Button btn onClick={() => alert('Clicked!')}>
        Click Alert
      </Button>
      <Button disabled onClick={() => alert('Should not show')}>
        Disabled Button
      </Button>
      <Button loading onClick={() => console.log('Should not log')}>
        Loading Button
        <i className={`fa-solid fa-spinner ${style.icon}`}></i>
      </Button>
      <Button btn className={style['my-custom-class']} primary>
        Custom Styled
      </Button>
      <Button btn primary>
        <icon>📧</icon> Send Email
      </Button>
    </>
  )
}

export default Buttons;