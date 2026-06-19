import { useForm } from 'react-hook-form'

type FormData = {
  name: string
  email: string
}

function App() {
  const { register, handleSubmit } = useForm<FormData>()

  const onSubmit = (data: FormData) => {
    console.log(data)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label>名前</label>
        <input {...register('name')} placeholder="山田太郎" />
      </div>
      <div>
        <label>メールアドレス</label>
        <input {...register('email')} type="email" placeholder="test@example.com" />
      </div>
      <button type="submit">送信</button>
    </form>
  )
}

export default App