const Product = require("../models/product");
exports.getproducts = async (req,res) => {
    try {
        const {category,search} = req.query;
        let query = {};
        if(category){
            query.category = category;
        }
        if(search){
            query.name = { $regex: search, $options: 'i' };
        }
        const products = await Product.find(query);
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getproductById = async (req,res) => {
    try {
        const productId = req.params.id;
        const foundProduct = await Product.findById(productId);
        if(!foundProduct){
            return res.status(404).json({ message: "Product not found" });
        }
        res.json(foundProduct);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.createproduct = async (req,res) => {
    try {
        const { name, description, price, imageUrl, category, stock } = req.body;   
        const newProduct = new Product({
            name,
            description,
            price,  
            imageUrl,
            category,
            stock
        });
        const savedProduct = await newProduct.save();
        res.status(201).json(savedProduct);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateproduct = async (req,res) => {
    try {
        const productId = req.params.id;
        const { name, description, price, imageUrl, category, stock } = req.body;
        const updatedProduct = await Product.findByIdAndUpdate(
            productId,
            { name, description, price, imageUrl, category, stock },
            { new: true }
        );  
        if(!updatedProduct){
            return res.status(404).json({ message: "Product not found" });
        }
        res.json(updatedProduct);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteproduct = async (req,res) => {
    try {
        const productId = req.params.id;
        const deletedProduct = await Product.findByIdAndDelete(productId);
        if(!deletedProduct){
            return res.status(404).json({ message: "Product not found" });
        }
        res.json({ message: "Product deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

