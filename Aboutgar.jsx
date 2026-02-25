import React, { useState, useEffect } from "react";

export default function Aboutgar() {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showHistory, setShowHistory] = useState(false);


  useEffect(() => {
    setTimeout(() => {
      setTeam([
        { id: 1, name: "Dhanush", role: "Founder & CEO" },
        { id: 2, name: "Priya", role: "Fashion Designer" },
        { id: 3, name: "Arjun", role: "Marketing Head" },
      ]);
      setLoading(false);
    }, 1500);
  }, []);

  return (
    <div className="aboutgar">
      <h1>About Our Garment Store</h1>

      <p>
        Welcome to <strong>GarmentStore</strong> – your one-stop destination 
        for trendy and affordable fashion. We provide high-quality clothing 
        for men and women with the latest fashion collections. Lorem ipsum dolor, sit amet consectetur adipisicing elit. Reiciendis esse soluta error animi nam! Aliquam fugit quisquam sit obcaecati nobis numquam dolores, quod dolor! Ducimus quia inventore, ut eum consectetur suscipit autem architecto hic expedita maiores totam repellat necessitatibus quas id perspiciatis voluptates asperiores harum cumque libero labore debitis! Doloribus molestiae ipsa repellendus minus facilis tenetur incidunt illum magni iste culpa ullam dolor at dicta asperiores eveniet magnam veniam, laborum aspernatur! Excepturi, doloremque ipsum et voluptatum nemo, voluptatibus impedit deleniti modi dolorum eum dolorem. Vero porro dolore ipsum praesentium inventore, assumenda amet quidem voluptatem harum beatae, sed ullam aut minima non eum sunt soluta ut similique! Labore, explicabo quisquam. Alias qui possimus dolores nam molestiae magni dolore iure odit cumque tempore! Eos dolore hic illum fugiat sequi ex. Expedita alias quaerat aliquam placeat voluptates explicabo ea commodi eum voluptatem. Natus soluta odio quas molestiae cum saepe nemo quae, nesciunt sed, sapiente laborum blanditiis perspiciatis a reiciendis ipsum provident! Adipisci esse deserunt quisquam sint id non? Ullam maxime, aliquid nesciunt commodi molestias autem mollitia dolor? Perspiciatis numquam recusandae iusto repellat necessitatibus delectus voluptates, eligendi voluptatem labore cumque odio esse sint provident nesciunt. Ipsam, asperiores atque eos at velit expedita repudiandae consequuntur.
      </p>

            <button 
        onClick={() => setShowHistory(!showHistory)}
        style={{ margin: "20px 0" }}
      >
        {showHistory ? "Hide History" : "View Our History"}
      </button>

      {showHistory && (
        <p>
          Founded in 2020, our store started as a small boutique in Chennai.
          Today, we serve thousands of happy customers across India.
          Our mission is to bring style, comfort, and affordability together.
        </p>
      )}

      <hr />

      <h2>Our Team</h2>

      {loading ? (
        <p>Loading team members...</p>
      ) : (
        <ul>
          {team.map((member) => (
            <li key={member.id}>
              <strong>{member.name}</strong> – {member.role}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}