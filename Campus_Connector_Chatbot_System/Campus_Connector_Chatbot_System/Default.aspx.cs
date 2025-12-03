using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;
using System.Data.SqlClient;
using System.Configuration;
using System.Media;

public partial class Default2 : System.Web.UI.Page
{
    protected void Page_Load(object sender, EventArgs e)
    {

    }
    protected void btnlogin_Click(object sender, EventArgs e)
    {
       // Response.Redirect("contact.html");

    }
    protected void btnregi_Click(object sender, EventArgs e)
    {

        SqlConnection con = new SqlConnection(ConfigurationManager.AppSettings["LIS"]);
        SqlCommand cmd = new SqlCommand();
        con.Open();
        cmd.Connection = con;
        cmd.CommandText = "select * from Registration where username=@un";
        cmd.Parameters.AddWithValue("@un", Request.Form["txtusername"].ToString());
        SqlDataReader dr = cmd.ExecuteReader();
        if (dr.Read())
        {
            con.Close();

            Response.Write("<script>alert('username already exist!!!..'); </script>");
            //Response.Write("<script>window.location.href='Default.aspx';</script>");
        }
        else
        {
             con = new SqlConnection(ConfigurationManager.AppSettings["LIS"]);
             cmd = new SqlCommand();
            con.Open();
            cmd.Connection = con;
            cmd.CommandText = "insert into Registration(name,email,contact,address,username,pwd) values (@name,@email,@contact,@address,@username,@pwd)";
            
            cmd.Parameters.AddWithValue("@name", Request.Form["txtname"].ToString());
            cmd.Parameters.AddWithValue("@email", Request.Form["txtemail"].ToString());
            cmd.Parameters.AddWithValue("@contact", Request.Form["txtcontact"].ToString());
            cmd.Parameters.AddWithValue("@address", Request.Form["txtaddress"].ToString());
            cmd.Parameters.AddWithValue("@username", Request.Form["txtusername"].ToString());
            cmd.Parameters.AddWithValue("@pwd", Request.Form["txtpwd"].ToString());

            int i = cmd.ExecuteNonQuery();
            con.Close();
            if (i > 0)
            {
                Response.Write("<script>alert('Your registration is succesfull..); </script>");
                //Response.Write("<script>window.location.href='Default.aspx';</script>");

            }
            
        }



       
    }
}