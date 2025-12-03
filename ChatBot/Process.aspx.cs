using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;

public partial class Process : System.Web.UI.Page
{
    protected void Page_Load(object sender, EventArgs e)
    {
       Response.Write("Data 1: " + Request.QueryString["s"]);
       // Response.Write("Data 1: " + Session["source"]);

        Response.Write("<br> Data 2: " + Request.QueryString["d"]);

        Session.Add("src", Request.QueryString["s"].ToString());
        Session.Add("dest", Request.QueryString["d"].ToString());

        Session.Add("dest_lat", Request.QueryString["lat"].ToString());
        Session.Add("dest_longi", Request.QueryString["longi"].ToString());

        string source = Request.QueryString["s"].ToString();

        //if (source.StartsWith("hvpm"))
        //{
        //    Response.Redirect("Path.aspx");
        //}
        //if (source.StartsWith("Shree Hanuman Vyayam Prasarak Mandal"))
        //{
        //    Response.Redirect("Path.aspx");
        //}
        //if (source.StartsWith("HVPM College"))
        //{
        //    Response.Redirect("Path.aspx");
        //}
        //if (source.StartsWith("HVP"))
        //{
        //    Response.Redirect("Path.aspx");
        //}

       
        Response.Redirect("Location.aspx");
     
    }
}