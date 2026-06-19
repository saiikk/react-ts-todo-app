import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { profileSchema, type Profile } from "./ProfileSchema";

function ProfileScreen() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Profile>({
    resolver: zodResolver(profileSchema),
  });

  const onSubmit = (data: Profile) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>名前</h2>
      <input {...register("name")} />
      <p>{errors.name?.message}</p>
      <h2>自己紹介</h2>
      <textarea {...register("description")} />
      <p>{errors.description?.message}</p>
      <h2>年齢</h2>
      <input
        type="number"
        {...register("age", {
          valueAsNumber: true,
        })}
      />
      <p>{errors.age?.message}</p>

      <button type="submit">保存</button>
    </form>
  );
}

export default ProfileScreen;
