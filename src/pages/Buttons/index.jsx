import style from './Button.module.scss'

import Button from '../../components/Button';

console.log(style);


function Buttons() {
  return (
    <>
      <Button>Click me</Button>
      <Button primary>Primary Button</Button>
      <Button href="https://google.com" target="_blank">Go to Google</Button>
      <Button size="small">Small</Button>
      <Button size="normal">Medium</Button>  
      <Button size="large">Large</Button>
      <Button bordered>Bordered</Button>
      <Button rounded>Rounded</Button>
      <Button primary rounded>Primary Rounded</Button>
      <Button onClick={() => alert('Clicked!')}>
        Click Alert
      </Button>
      <Button disabled onClick={() => alert('Should not show')}>
        Disabled Button
      </Button>
    </>
  )
}

export default Buttons;