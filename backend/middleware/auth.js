exports.loginUser = async (req, res) => {
  try {
    const db = _db.getDb();
    const { email, password } = req.body;

    const user = await db.collection("users").findOne({ email });

    if (!user) {
      return res.send("Invalid email or password");
    }

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.send("Invalid email or password");
    }

    req.session.userId = user._id;
    req.session.role = user.role;

    res.redirect("/user/dashboard");

  } catch (err) {
    console.log(err);
    res.send("Login error");
  }
};
exports.requireUser = (req,res,next)=>{
if(!req.session.userId){
return res.redirect("/login")
}
next()
}

exports.requireAdmin = (req,res,next)=>{
if(!req.session.adminId){
return res.redirect("/admin-login")
}
next()
}

exports.requireDriver = (req,res,next)=>{
if(!req.session.driverId){
return res.redirect("/driver-login")
}
next()
}