
const EmailTemplate = ({otp, firstName, lastName}) => {
  return (
    <div className='h-screen w-full '>
        <div className='w-full h-[50%] flex items-start justify-center p-10 flex-col gap-5 '>
            <h1 className='text-5xl font-bold '>Welcome to Scratch-Auth</h1>
            <h3 className='text-2xl'>Hi {firstName} {lastName}!! </h3>
            <p className='text-2xl'>Your <span className='font-bold'>OTP</span> for our platform is <span className='font-bold'>{otp}</span> </p>
            <p className='mt-10 text-gray-300'>If you didnot request for an OTP then please report this to admin@scratch-auth.com</p>
        </div>
    </div>
  )
}

export default EmailTemplate