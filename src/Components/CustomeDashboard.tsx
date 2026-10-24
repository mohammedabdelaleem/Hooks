import useLocalStorage from '../hooks/useLocalStorage'

export default function CustomeDashboard() {
const key:string = 'username';
    const {value:username , setValue:setUsername} = useLocalStorage(key, `init ${key} `)
    const {value:email , setValue:setEmail} = useLocalStorage('email', `init email `)

    const handleUsername= (e: React.ChangeEvent<HTMLInputElement>)=>{
        setUsername(e.target.value)
    }

     const handleEmail= (e: React.ChangeEvent<HTMLInputElement>)=>{
        setEmail(e.target.value)
    }

  return (
   <>
    <div>CustomeDashboard</div>
    <p>username : {username}</p>
    <input type='text' placeholder='username' title='username' value={username} onChange={handleUsername} />

    <hr />
    <hr />

     <p>email : {email}</p>
    <input type='text' placeholder='email' title='email' value={email} onChange={handleEmail} />
    </>
  )
}
