const md = document.getElementById("md");
md.value = decodeURIComponent(location.hash.slice(1));
md.select();
