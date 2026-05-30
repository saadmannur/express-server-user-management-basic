"use client"
import { FloppyDisk } from '@gravity-ui/icons';
import { Button, Description, FieldError, FieldGroup, Fieldset, Form, Input, Label, TextField } from '@heroui/react';
import { redirect } from 'next/navigation';

const AddANewProduct = () => {

    const onSubmit = async (e) => {
        e.preventDefault()

        const formData = new FormData(e.target);
        const newProduct = Object.fromEntries(formData.entries());

        console.log(newProduct);

        const req = await fetch("http://localhost:8000/products", {
            method: "POST",
            headers: {
                "content-type" : "application/json"
            },
            body: JSON.stringify(newProduct)
        });
        const res = await req.json();
        console.log("from new products",res)

        if(res.success){
            alert("Product added successfully")
            redirect("/products")
        }

    }

    return (
        <div className='flex justify-center items-center'>
            <div>
                <h2 className='text-3xl font-bold my-3 '>Add new product</h2>
                <Form className="w-full max-w-96" onSubmit={onSubmit}>
                    <Fieldset>
                        <FieldGroup>
                            <TextField
                                isRequired
                                name="name"
                                validate={(value) => {
                                    if (value.length < 3) {
                                        return "Name must be at least 3 characters";
                                    }
                                    return null;
                                }}
                            >
                                <Label>Product Name</Label>
                                <Input placeholder="Laptop" />
                                <FieldError />
                            </TextField>
                            <TextField
                                isRequired
                                name="price"
                                validate={(value) => {
                                    if (value.length < 3) {
                                        return "Price must be at least 3 characters";
                                    }
                                    return null;
                                }}
                            >
                                <Label>Price</Label>
                                <Input placeholder="12,000" />
                                <FieldError />
                            </TextField>
                        </FieldGroup>
                        <Fieldset.Actions>
                            <Button type="submit">
                                <FloppyDisk />
                                Add a New Product
                            </Button>
                            <Button type="reset" variant="secondary">
                                Cancel
                            </Button>
                        </Fieldset.Actions>
                    </Fieldset>
                </Form>
            </div>
        </div>
    );
};

export default AddANewProduct;