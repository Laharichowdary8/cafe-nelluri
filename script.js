function showOrderForm() {

    document.getElementById("order-section").style.display = "block";

    document.getElementById("order-section")
        .scrollIntoView({ behavior: "smooth" });
}

function submitOrder() {

    let name =
        document.getElementById("customerName").value;

    let mobile =
        document.getElementById("mobileNumber").value;

    let item =
        document.getElementById("menuItem").value;

    let qty =
        document.getElementById("quantity").value;

    alert(
        "Order Confirmed!\n\n" +
        "Name: " + name +
        "\nMobile: " + mobile +
        "\nItem: " + item +
        "\nQuantity: " + qty
    );
}