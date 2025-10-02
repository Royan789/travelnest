document.addEventListener("DOMContentLoaded", function () {
  const container = document.getElementById("packages-container");

  // এখানে কতগুলো pack-x.html আছে সেটা লিখো
  const totalPacks = 1; // আপাতত শুধু 1, তুমি ৫০ পর্যন্ত দিতে পারো

  for (let i = 1; i <= totalPacks; i++) {
    fetch(`pack/pack-${i}.html`)
      .then(res => res.text())
      .then(data => {
        container.innerHTML += data;
      })
      .catch(err => console.log(`pack-${i}.html not found`));
  }
});
