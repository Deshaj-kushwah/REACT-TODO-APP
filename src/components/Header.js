function Header()
{
    return <>
      <div className='container-fluid d-flex justify-content-between align-items-center bg-primary text-white'>
        <div style={{fontSize: '0.6rem', fontWeight: 'bold'}}>
            <h1 className='text-center mt-2'>Todo App</h1>
            <p className='text-center' style={{marginLeft:"20px"}}>A simple Todo application built with React</p>
        </div>
        {/* <div className='d-flex align-items-center log justify-content-around'>
            <div className='but'>Get Start</div>
            <div className='but's>Get In</div>
        </div> */}
      </div>
      </>
}
export default Header;