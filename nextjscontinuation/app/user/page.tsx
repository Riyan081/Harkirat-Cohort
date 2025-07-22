import { useEffect, useState } from "react";
import axios from "axios";

export default async function Home() {
  const response = await axios.get(
    "https://week-13-offline.kirattechnologies.workers.dev/api/v1/user/details"
  );

  await new Promise(r => setTimeout(r,1000));
  const data = response.data;

  return (
    <div>
      UserPage
      {data.name}
    </div>
  );
}
