using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;
using System.Data.SqlClient;
using System.Configuration;

public partial class MasterPage : System.Web.UI.MasterPage
{
    protected void Page_Load(object sender, EventArgs e)
    {

    }
    protected void btnlogin_Click(object sender, EventArgs e)
    {
        Response.Redirect("contact.html");

    }
    protected void btnregi_Click(object sender, EventArgs e)
    {
        //Response.Write(txtusername.Text);

       Response.Write(Request.Form["Name"]);
       

        //Response.Redirect("abaout.html");
        //SqlConnection con = new SqlConnection(ConfigurationManager.AppSettings["LIS"]);
        //SqlCommand cmd = new SqlCommand();
        //con.Open();
        //cmd.Connection = con;
        //cmd.CommandText = "insert into Registration(username,dl_no,regi_no,dl_certificate,email,pwd,contact) values (@username,@dl_no,@regi_no,@dl_certificate,@email,@pwd,@contact)";
        //cmd.Parameters.AddWithValue("@username", txtusername.Text);
        //cmd.Parameters.AddWithValue("@dl_no", txtdlno.Text);
        //cmd.Parameters.AddWithValue("@regi_no", txtregi.Text);
        //cmd.Parameters.AddWithValue("@dl_certificate", FileUpload_DL.FileName);
        //cmd.Parameters.AddWithValue("@email", txtemail.Text);
        //cmd.Parameters.AddWithValue("@pwd", txtpwd.Text);
        //cmd.Parameters.AddWithValue("@contact", txtcontact.Text);
        //int i = cmd.ExecuteNonQuery();
        //con.Close();


    }
}
