// GANTI DENGAN KONFIGURASI FIREBASE KAMU
const firebaseConfig = {
  "project_info": {
    "project_number": "416800802172",
    "project_id": "ls-vatican",
    "storage_bucket": "ls-vatican.firebasestorage.app"
  },
  "client": [
    {
      "client_info": {
        "mobilesdk_app_id": "1:416800802172:android:e32c637efc062ba36650f9",
        "android_client_info": {
          "package_name": "Google.Login"
        }
      },
      "oauth_client": [
        {
          "client_id": "416800802172-jj97p31jmqrdv6vq562jf1m2jjlukolr.apps.googleusercontent.com",
          "client_type": 3
        }
      ],
      "api_key": [
        {
          "current_key": "AIzaSyCqzhSv0I9vqJuvtwnm7a5VcPoj2Y5ozg8"
        }
      ],
      "services": {
        "appinvite_service": {
          "other_platform_oauth_client": [
            {
              "client_id": "416800802172-jj97p31jmqrdv6vq562jf1m2jjlukolr.apps.googleusercontent.com",
              "client_type": 3
            }
          ]
        }
      }
    }
  ],
  "configuration_version": "1"
};

// Inisialisasi Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const provider = new firebase.auth.GoogleAuthProvider();

const loginBtn = document.getElementById('google-login-btn');
const userInfo = document.getElementById('user-info');

// Fungsi Login
loginBtn.onclick = () => {
    auth.signInWithPopup(provider)
        .then((result) => {
            const user = result.user;
            showUser(user);
        }).catch((error) => {
            console.error(error.message);
            alert("Gagal login: " + error.message);
        });
};

function showUser(user) {
    loginBtn.style.display = 'none';
    userInfo.style.display = 'block';
    document.getElementById('user-name').innerText = user.displayName;
    document.getElementById('user-photo').src = user.photoURL;
}

function logout() {
    auth.signOut().then(() => {
        location.reload();
    });
}

// Cek status login saat halaman dimuat
auth.onAuthStateChanged((user) => {
    if (user) {
        showUser(user);
    }
});
