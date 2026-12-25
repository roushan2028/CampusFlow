const Resource = require("../model/Resource");

const createResource = async (req, res) => {
  try {
    const { name, category, location, capacity } = req.body;

    const newResource = new Resource({
      name,
      category,
      location,
      capacity,
    });

    await newResource.save();

    return res.status(201).json({
      message: "Resource created successfully",
      resource: newResource,
    });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
};

const getAllResource = async(req,res) =>{
  try{
    const resources = await Resource.find();
    console.log(resources);
    return res.status(200).json({resources:resources});
  }catch(e){
    return res.status(500).json({ message: e.message });
  }
}

const updateResource = async(req,res)=>{
  try{
    const resource = await Resource.findById(req.params.id);

    if(!resource) {
      return res.status(404).json({message:"Resource not found"});
    }

    const {name,category,location,capacity} = req.body;

    resource.name = name ?? resource.name;
    resource.category = category ?? resource.category;
    resource.location = location ?? resource.location;
    resource.capacity = capacity ?? resource.capacity;

    await resource.save();

    return res.status(200).json({message:"resource successfully update",resource});

  }catch(e){
    return res.status(500).json({ message: e.message });
  }
}

const deleteResource = async(req,res)=>{
  try{
    const resource = await Resource.findById(req.params.id);
    if(!resource){
      return res.status(404).status({message:"Resource not found"});
    }
    await Resource.findByIdAndDelete(req.params.id);
    return res.status(200).json({message:"Resource successfully deleted",resource});
  }catch(e){
    return res.status(500).json({ message: e.message });
  }
}


module.exports = { createResource ,getAllResource,updateResource,deleteResource};
