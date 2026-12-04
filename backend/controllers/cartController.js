import userModel from '../models/userModel.js';

const addToCart = async (req, res) => {
    try {
      console.log("user iD :", req.body.userId)
      let userData = await userModel.findById({ _id:req.body.userId });
      console.log("User Data:", userData)
      let cartData = await userData.cartData;
      if (!cartData[req.body.itemId]) {
        cartData[req.body.itemId] = 1;
      } else {
        cartData[req.body.itemId] += 1;
      }
      await userModel.findByIdAndUpdate(req.body.userId,{cartData});
      res.json({ success: true, message: "Added in Cart" });
    } catch (error) {
        console.log(error)
        res.json({success:false, message:"Error"})
    }
}

const removeFromCart = async (req, res) => {
  try {
    let userData = await userModel.findById(req.body.userId);
    let cartData = await userData.cartData;
    if (cartData[req.body.itemId]>0) {
      cartData[req.body.itemId] -= 1;      
    }
    await userModel.findByIdAndUpdate(req.body.userId,{cartData});
    res.json({success:true, message:"Removed to Cart"})
  } catch (error) {
    console.log(error)
    res.json({success:false, message:"Error"})
  }
}

const fetchFromCart = async (req, res) => {
  try {
    let userData = await userModel.findById(req.body.userId);
    let cartData = await userData.cartData;
    res.json({success:true, cartData})
  } catch (error) {
    console.log(error)
    res.json({success: false, message:"Error"})
  }
}


export {addToCart, removeFromCart, fetchFromCart}