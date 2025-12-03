using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;
using System.Data.SqlClient;
using System.Configuration;

public partial class Login : System.Web.UI.Page
{
    protected void Page_Load(object sender, EventArgs e)
    {
        string uname = Request.QueryString["Name"].ToString();
        string pwd = Request.QueryString["pwd"].ToString();

       


        if (uname == "admin" && pwd == "admin")
        {
           Response.Redirect("Admin/Default.aspx"); 
           
        }
        else
        {
            SqlConnection con = new SqlConnection(ConfigurationManager.AppSettings["LIS"]);
            SqlCommand cmd = new SqlCommand();
            con.Open();
            cmd.Connection = con;
            cmd.CommandText = "select id from Registration where username=@username and pwd=@pwd";
            cmd.Parameters.AddWithValue("@username", uname);
            cmd.Parameters.AddWithValue("@pwd", pwd);
            SqlDataReader dr = cmd.ExecuteReader();
            if (!dr.HasRows)
            {
                Response.Write("<script>alert('login Fail...Enter correct User Name or Password'); </script>");
                Response.Write("<script>window.location.href='Default.aspx';</script>");

            }
            else
            {
                while (dr.Read())
                {
                    Session.Add("uid", dr.GetInt32(0));
                }
                    Response.Redirect("User/UserHome.aspx");
                
            }
            con.Close();

            
        }

    }
}