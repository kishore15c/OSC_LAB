<?php
session_start();
include ('db.php');
if(isset($_POST['login'])){
    $username=$_POST['username'];
    $password=$_POST['password'];
    $sql="SELECT * FROM users WHERE username='$username' AND password='$password'";
    $result=mysqli_query($conn,$sql);
    if(mysqli_num_rows($result)==1){
        $_SESSION['username']=$username;
        header("location: dashboard.php");
        exit();
    }
    else{
        echo ("Invalid Username or Password");
    }
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=
    , initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <form method ="POST">
        username: <input type="text" name="username" required><br>
        password: <input type="password" name="password" required><br>
        <input type="submit"name="login" value="Login">
    </form>
</body>
</html>