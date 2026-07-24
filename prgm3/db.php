<?php
$server="localhost";
$username="root";
$password="";
$database="feedbackdb";
$conn=mysqli_connect($server,$username,$password,$database);
if($conn){
    echo ("Connection Successful");
}
else{
    echo ("Connection Failed");
}
?>